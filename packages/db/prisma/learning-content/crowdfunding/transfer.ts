import { crowdLesson, t } from "./model";

type Text = ReturnType<typeof t>;

export function passage(chapter: number, title: string, prompt: Text): Text {
  return reference(
    "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_" + chapter,
    "Advances in Crowdfunding, ch. " + chapter + ", " + title,
    prompt,
  );
}

export function reference(url: string, title: string, prompt: Text): Text {
  const link = `[${title}](${url}).`;
  return t(
    "Read: " + link + " " + prompt[0],
    "Bài đọc (tiếng Anh): " + link + " " + prompt[1],
  );
}

export function transfer(lesson: Parameters<typeof crowdLesson>[0]) {
  return { lesson: crowdLesson(lesson), check: lesson.check };
}
