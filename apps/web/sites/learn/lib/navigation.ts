import {
  BookOpen,
  Bot,
  Boxes,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  FileText,
  GraduationCap,
  LibraryBig,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const learnDocItems = [
  {
    title: "How Learn works",
    slug: "how-learn-works",
    href: "/docs/how-learn-works",
    icon: BookOpen,
  },
  {
    title: "Course guide",
    slug: "course-guide",
    href: "/docs/course-guide",
    icon: GraduationCap,
  },
  {
    title: "Release notes",
    slug: "release-notes",
    href: "/docs/release-notes",
    icon: Zap,
  },
  {
    title: "Support",
    slug: "support",
    href: "/docs/support",
    icon: MessageSquareText,
  },
] as const;

export const learnMenus: {
  label: string;
  wide?: boolean;
  items: readonly {
    title: string;
    icon: LucideIcon;
    description?: string;
    slug: string;
    href?: string;
  }[];
}[] = [
  {
    label: "Product",
    items: [
      {
        title: "Course overview",
        slug: "course-overview",
        icon: Boxes,
        description: "Browse learning paths without signing in",
      },
      {
        title: "Catalog",
        slug: "catalog",
        icon: LibraryBig,
        description: "Search practical courses and inspect modules",
      },
      {
        title: "Practice sessions",
        slug: "practice-sessions",
        icon: Workflow,
        description: "Lessons, coding exercises, and quizzes",
      },
      {
        title: "AI learning",
        slug: "ai-learning",
        icon: Sparkles,
        description: "Guided academic and technical workflows",
      },
    ],
  },
  {
    label: "Use cases",
    wide: true,
    items: [
      {
        title: "Data analysis",
        slug: "data-analysis",
        icon: Database,
      },
      {
        title: "Research writing",
        slug: "research-writing",
        icon: FileText,
      },
      { title: "Python practice", slug: "python-practice", icon: Code2 },
      { title: "Academic AI", slug: "academic-ai", icon: Bot },
      { title: "Finance modeling", slug: "finance-modeling", icon: Braces },
      { title: "Course previews", slug: "course-previews", icon: Search },
      {
        title: "Progress tracking",
        slug: "progress-tracking",
        icon: CheckCircle2,
      },
      { title: "Learner support", slug: "learner-support", icon: ShieldCheck },
    ],
  },
  {
    label: "Docs",
    items: learnDocItems,
  },
];

export function findLearnMenuItem(slug: string) {
  for (const group of learnMenus) {
    const item = group.items.find((item) => item.slug === slug);
    if (item) return item;
  }
}
