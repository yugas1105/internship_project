import * as React from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

import ActivePostingsTab from "./tabs/ActivePostingsTab";
import DraftsTab from "./tabs/DraftsTab";
import ClosedPostingsTab from "./tabs/ClosedPostingsTab";

import {
  fetchInternshipPostingsByCompanyId,
} from "../../../apiCalls/InternshipApi";

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const userData = useSelector((state) => state.user?.userData);

  // This must be the Industry document ID.
  const companyId = userData?.profileKey?._id;

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["internship-postings", companyId],
    queryFn: () => fetchInternshipPostingsByCompanyId(companyId),
    enabled: Boolean(companyId),
    refetchOnMount: "always",
  });

  const postings = data?.data || [];

  const activePostings = postings.filter(
    (posting) => posting.status === "published"
  );

  const draftPostings = postings.filter(
    (posting) => posting.status === "draft"
  );

  const closedPostings = postings.filter(
    (posting) => posting.status === "closed"
  );

  if (!companyId) {
    return (
      <Typography color="error">
        Industry company ID not found in Redux.
      </Typography>
    );
  }

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Typography color="error">
        {error?.message || "Unable to fetch internship postings"}
      </Typography>
    );
  }

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={(event, newValue) => setValue(newValue)}
        >
          <Tab label={`Active Postings (${activePostings.length})`} />
          <Tab label={`Drafts (${draftPostings.length})`} />
          <Tab label={`Closed Postings (${closedPostings.length})`} />
        </Tabs>
      </Box>

      <Box sx={{ display: value === 0 ? "block" : "none", p: 2 }}>
        <ActivePostingsTab postings={activePostings} />
      </Box>

      <Box sx={{ display: value === 1 ? "block" : "none", p: 2 }}>
        <DraftsTab postings={draftPostings} />
      </Box>

      <Box sx={{ display: value === 2 ? "block" : "none", p: 2 }}>
        <ClosedPostingsTab postings={closedPostings} />
      </Box>
    </Box>
  );
}