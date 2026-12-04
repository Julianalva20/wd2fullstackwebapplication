-- IMR movies table
-- Author: Yassine Ouzzi | Date: 2026-12-01
-- Recreates the movies table the way Week 10 teaches it, with RLS off for now,
-- and adds three sample rows so the list page has data to show.

drop table if exists public.movies;

create table movies (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  actors text not null,
  release_year int not null,
  created_at timestamptz default now()
);

grant select, insert, update, delete on movies to anon, authenticated;

insert into movies (title, actors, release_year) values
  ('The Matrix', 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss', 1999),
  ('Inception', 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page', 2010),
  ('Spirited Away', 'Rumi Hiiragi, Miyu Irino', 2001);