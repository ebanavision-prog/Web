import { cache } from "react";
import { db } from "./db";

export const getVocesGuests = cache(async () => {
  return db.vocesGuest.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } });
});

export const getVocesSettings = cache(async () => {
  return db.vocesSettings.findUnique({ where: { id: 1 } });
});
