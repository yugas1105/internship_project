import React from "react";
import PostingList from "./PostingList";

export default function DraftsTab({ postings = [] }) {
  return <PostingList postings={postings} status="Draft" />;
}