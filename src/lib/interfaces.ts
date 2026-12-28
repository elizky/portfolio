export interface SideProjects {
  title: string;
  slug: string;
  image: string;
  images: string[];
  link: string;
  techStack: string[];
}

export interface ProjectDetailPageProps {
  project: SideProjects;
  relatedProjects: SideProjects[];
}

export interface AboutMessage {
  AboutMe: {
    bio: Record<string, string>;
  };
}
