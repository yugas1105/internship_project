import React from "react";
import PostingList from "./PostingList";

export default function ClosedPostingsTab({ postings = [] }) {
  return <PostingList postings={postings} status="Closed" />;
}