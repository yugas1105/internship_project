import React from "react";
import PostingList from "./PostingList";

export default function ActivePostingsTab({ postings = [] }) {
  return <PostingList postings={postings} status="Published" />;
}