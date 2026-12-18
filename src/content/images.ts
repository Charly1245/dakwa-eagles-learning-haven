// All school photographs used on the website live here.
// To add a photo: upload it, add its pointer import below, then add an entry to `galleryItems`.
import primaryGroup from "@/assets/primary-pupils-group.jpg.asset.json";
import nurseryGroup from "@/assets/nursery-pupils-group.jpg.asset.json";
import secondaryStudents from "@/assets/secondary-students.jpg.asset.json";
import schoolCommunity from "@/assets/school-community.jpg.asset.json";
import excursionHorse from "@/assets/excursion-horse.jpg.asset.json";
import excursionPlayground from "@/assets/excursion-playground.jpg.asset.json";
import climbingBoy from "@/assets/climbing-frame-boy.jpg.asset.json";
import climbingFriends from "@/assets/climbing-frame-friends.jpg.asset.json";
import crest from "@/assets/school-crest.png.asset.json";

export type Photo = { src: string; alt: string; width: number; height: number };

export const crestUrl = crest.url;

export const photos = {
  primaryGroup: {
    src: primaryGroup.url,
    alt: "Primary pupils of Diligence Eagles International Academy standing together in school uniform",
    width: 1050,
    height: 750,
  },
  nurseryGroup: {
    src: nurseryGroup.url,
    alt: "Younger pupils of Diligence Eagles International Academy in blue school uniform",
    width: 1050,
    height: 750,
  },
  secondaryStudents: {
    src: secondaryStudents.url,
    alt: "Secondary students of Diligence Eagles International Academy in red check uniform",
    width: 1050,
    height: 750,
  },
  schoolCommunity: {
    src: schoolCommunity.url,
    alt: "Students and staff of Diligence Eagles International Academy gathered outside a classroom",
    width: 1050,
    height: 750,
  },
  excursionHorse: {
    src: excursionHorse.url,
    alt: "Pupils gently stroking a horse during a school excursion",
    width: 780,
    height: 1040,
  },
  excursionPlayground: {
    src: excursionPlayground.url,
    alt: "Pupils climbing a large rope play structure at a park during an excursion",
    width: 720,
    height: 1280,
  },
  climbingBoy: {
    src: climbingBoy.url,
    alt: "A smiling pupil climbing a rope frame with classmates behind him",
    width: 780,
    height: 1040,
  },
  climbingFriends: {
    src: climbingFriends.url,
    alt: "Two pupils sitting together on a rope climbing frame",
    width: 780,
    height: 1040,
  },
} satisfies Record<string, Photo>;

export const galleryCategories = [
  "Campus Life",
  "School Events",
  "Excursions",
  "Sports & Play",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = Photo & { id: string; caption: string; category: GalleryCategory };

export const galleryItems: GalleryItem[] = [
  { id: "primary-group", ...photos.primaryGroup, caption: "Our primary pupils", category: "Campus Life" },
  { id: "excursion-horse", ...photos.excursionHorse, caption: "A gentle new friend on excursion day", category: "Excursions" },
  { id: "secondary-students", ...photos.secondaryStudents, caption: "Secondary students in uniform", category: "Campus Life" },
  { id: "climbing-boy", ...photos.climbingBoy, caption: "Confidence on the climbing frame", category: "Sports & Play" },
  { id: "nursery-group", ...photos.nurseryGroup, caption: "Our younger pupils together", category: "Campus Life" },
  { id: "excursion-playground", ...photos.excursionPlayground, caption: "Adventure at the park", category: "Excursions" },
  { id: "school-community", ...photos.schoolCommunity, caption: "Students and staff together", category: "School Events" },
  { id: "climbing-friends", ...photos.climbingFriends, caption: "Friends at play", category: "Sports & Play" },
];
