import { auth } from "../../../../../../auth";
import { getThesis } from "@/sites/learn/lib/researchGallery/theses/published";
import { creditStudies } from "@/sites/learn/lib/researchGallery/theses/credit-labs/studies";
import { notebook } from "@/sites/learn/lib/researchGallery/theses/credit-labs/notebook";
import { reports } from "@/sites/learn/lib/researchGallery/theses/report-labs/studies";
import { reportNotebook } from "@/sites/learn/lib/researchGallery/theses/report-labs/notebook";
import { reportCsv } from "@/sites/learn/lib/researchGallery/theses/report-labs/data";
import { csv } from "@/sites/learn/lib/researchGallery/theses/credit-labs/data";

const headers = {"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
export async function GET(_request:Request,ctx:{params:Promise<{slug:string;file:string}>}) {
  const session=await auth();
  if(!(session?.user as {id?:string}|undefined)?.id)return new Response(null,{status:401,headers});
  const {slug,file}=await ctx.params;
  const topic=(getThesis(slug) ?? getThesis(slug,"finance-banking") ?? getThesis(slug,"business") ?? getThesis(slug,"economics"))?.topic;
  if(!topic||(!creditStudies[topic.id]&&!reports[topic.id])||!["data.csv","en.ipynb","vi.ipynb"].includes(file))
    return new Response(null,{status:404,headers});
  const data=file==="data.csv";
  const [dataset,generate]=reports[topic.id]?[reportCsv,reportNotebook] as const:[csv,notebook] as const;
  const body=data?dataset(topic.id):JSON.stringify(generate(topic,file==="vi.ipynb"?1:0));
  return new Response(body,{headers:{...headers,
    "Content-Disposition":`attachment; filename="${slug}${data?".csv":"-"+file}"`,
    "Content-Type":data?"text/csv; charset=utf-8":"application/x-ipynb+json; charset=utf-8",
  }});
}
