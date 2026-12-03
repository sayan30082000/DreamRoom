import { projects } from "@/lib/data/projects";
import { rooms } from "@/lib/data/rooms";
import type { ArchProject } from "./ProjectArch";

const roomName = (id: string) => rooms.find((room) => room.id === id)?.name ?? id;

/** Every portfolio project, shaped for the project ribbon (homepage and /projects). */
export const archProjects: ArchProject[] = projects.map((project) => ({
  id: project.id,
  title: project.title,
  location: project.location,
  style: project.style,
  year: project.year,
  areaSqm: project.areaSqm,
  room: roomName(project.roomType),
  image: project.image,
  alt: `${project.title} — ${roomName(project.roomType).toLowerCase()} in ${project.location}`,
  summary: project.summary,
}));
