import { decisionsAndLoops, functions } from "./control-flow";
import { files, lists, strings } from "./data";
import { dataTypes, gettingStarted } from "./foundations";
import { tkinter } from "./project";

export const modulePlans = [
  { key: "setup", lessons: gettingStarted },
  { key: "numbers", lessons: dataTypes },
  { key: "control", lessons: decisionsAndLoops },
  { key: "functions", lessons: functions },
  { key: "strings", lessons: strings },
  { key: "lists", lessons: lists },
  { key: "files", lessons: files },
  { key: "tkinter", lessons: tkinter },
] as const;
