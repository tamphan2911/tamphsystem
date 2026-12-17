"use server";

import {prisma} from "@repo/db";
import {auth} from "../../../../auth";
import {parseDraft} from "@/sites/learn/lib/researchGallery/theses/draft";
import {reviews} from "@/sites/learn/lib/researchGallery/theses/reviewed";
import {catalogEntries} from "@/sites/learn/lib/researchGallery/theses/library";
import {revalidatePath} from "next/cache";

export async function updateStudy(topicId:number,operation:"add"|"save"|"remove",revision=0,payload?:unknown){
  const userId=(await auth())?.user?.id;
  if(!userId)return "login";
  if(!catalogEntries.some(e=>e.topic.id===topicId)||!Number.isSafeInteger(revision)||revision<0)return "invalid";
  const key={userId,topicId};
  if(operation==="add"){
    if(!reviews[topicId])return "invalid";
    await prisma.learnThesisProject.upsert({where:{userId_topicId:key},create:key,update:{}});
  }else if(operation==="save"){
    const draft=parseDraft(payload);
    if(!draft)return "invalid";
    const result=await prisma.learnThesisProject.updateMany({where:{...key,revision},data:{draft,revision:{increment:1}}});
    if(result.count!==1)return "conflict";
  }else if(operation==="remove"){
    const result=await prisma.learnThesisProject.deleteMany({where:{...key,revision}});
    if(result.count!==1)return "conflict";
  }else return "invalid";
  revalidatePath("/use-cases/workspace");
  return "ok";
}
