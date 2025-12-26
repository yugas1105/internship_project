import {
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Avatar,
  Button,
} from "@mui/material";
import CustomTable from "../../../components/CustomTable";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCompany } from "../../../apiCalls/IndustryApi.jsx";
import LinkIcon from "@mui/icons-material/Link";
import PersonIcon from "@mui/icons-material/Person";
import { createMou, fetchMouByCollege } from "../../../apiCalls/MousApi.jsx";
import { useAlert } from "../../../components/CustomAlert.jsx";
import { useSelector } from "react-redux";
import AutorenewIcon from "@mui/icons-material/Autorenew";

const PendingMoUs = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { userData } = useSelector((state) => state.user);

  const collegeId = userData?.profileKey?._id;
  const { showAlert } = useAlert();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["industries"],
    queryFn: fetchCompany,
    enabled: false,
  });

  const { data: mous = [], refetch: refetchMou } = useQuery({
    queryKey: ["mous", collegeId],
    queryFn: () => fetchMouByCollege(collegeId),
    enabled: !!collegeId,
  });

  const getMouStatusForCompany = (companyId) => {
    const mou = mous.find((m) => m.companyId?._id === companyId);
    return mou?.status || null;
  };
  
  const industries = data?.data || data || [];

  const handleSelect = async (industry) => {
    try {
      if (!collegeId) {
        showAlert("College ID not found", "error");
        return;
      }

      await createMou({
        collegeId,
        companyId: industry._id,
      });
      await refetchMou();

      showAlert("Connect request sent successfully", "success");
      setIsDrawerOpen(false);
    } catch (error) {
      showAlert(
        error?.response?.data?.message || "Failed to send MoU request",
        "error"
      );
    }
  };

  const openDialog = () => {
    setIsDrawerOpen(true);
    refetch();
  };

  const columns = [
    {
      accessorKey: "companyId.name",
      header: "Company",
    },
    {
      accessorKey: "companyId.contactEmail",
      header: "Company Email ",
    },
    {
      accessorKey: "companyId.website",
      header: "Company Website ",
    },
    // {
    //   accessorKey: "collegeId.name",
    //   header: "College",
    // },

    {
      accessorKey: "status",
      header: "Status",
    },
    {
      accessorKey: "approachDate",
      header: "Approach Date",
      Cell: ({ cell }) => new Date(cell.getValue()).toLocaleDateString(),
    },
  ];

  return (
    <>
      <CustomTable
        columns={columns}
        data={mous}
        addButtonLabel="Add new partner"
        onAddClick={openDialog}
        rowHeight={40}
      />

      <Dialog
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Add Companies</DialogTitle>

        <DialogContent dividers>
          {isLoading ? (
            <CircularProgress />
          ) : isError ? (
            <Typography color="error">Failed to load companies</Typography>
          ) : industries.length === 0 ? (
            <Typography>No companies found</Typography>
          ) : (
            <List>
              {industries.map((industry, index) => {
                const mouStatus = getMouStatusForCompany(industry._id);

                return (
                  <React.Fragment key={industry._id}>
                    <ListItem disablePadding>
                      <ListItemButton sx={{ alignItems: "center" }}>
                        <Avatar
                          src={industry.contactPerson?.profileImage || ""}
                          alt={industry.contactPerson?.name || "User"}
                          sx={{ width: 40, height: 40, mr: 2 }}
                        >
                          <PersonIcon />
                        </Avatar>

                        <ListItemText
                          sx={{ flex: 1 }}
                          primary={
                            <Typography variant="subtitle1" fontWeight={350}>
                              {industry.name}
                            </Typography>
                          }
                          secondary={
                            industry.address && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {industry.address}
                              </Typography>
                            )
                          }
                        />

                        {/* ✅ BUTTON LOGIC */}
                        {mouStatus ? (
                          <Button
                            variant="outlined"
                            size="small"
                            disabled
                            startIcon={
                              mouStatus === "Pending" ||
                              mouStatus === "Processing" ? (
                                <AutorenewIcon />
                              ) : null
                            }
                          >
                            {mouStatus}
                          </Button>
                        ) : (
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<LinkIcon />}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelect(industry);
                            }}
                          >
                            Connect
                          </Button>
                        )}
                      </ListItemButton>
                    </ListItem>

                    {index !== industries.length - 1 && <Divider />}
                  </React.Fragment>
                );
              })}
            </List>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PendingMoUs;
