// All school photographs used on the website live here.
// These are the fixed photos used in page banners and sections. Gallery photos are managed in the Admin area.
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

// Categories the admin can file a gallery photo under. Gallery photos themselves are
// added and removed in the Admin area.
export const galleryCategories = [
  "Campus Life",
  "Class Activities",
  "Learning Sessions",
  "School Events",
  "Cultural Programmes",
  "Excursions",
  "Sports & Play",
] as const;
