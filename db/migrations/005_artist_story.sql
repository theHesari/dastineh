-- Phase 6: the artist's story (F-11.R14) and a workshop photo for sample artists (F-07).
alter table artists add column photo_url text;
alter table artists add constraint bio_length check (char_length(bio) <= 1200);
