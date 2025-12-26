
import { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { useAxios } from "../hooks/useAxios";
import SearchArea from "../components/home/SearchArea";
import PostArea from "../components/home/PostArea";

type Post = {
  id: number;
  title: string;
  category: string;
  username: string;
  author: string;
  thumbnail: string | null;
  desc: string;
  regdate: string;
};

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString();
  } catch {
    return iso;
  }
}

export default function Home() {
  return (
    <div className="page__home">
      <SearchArea />
      <PostArea />
    </div>
  );
}

