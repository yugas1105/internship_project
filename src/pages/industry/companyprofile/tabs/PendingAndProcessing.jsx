import CustomTable from "../../../../components/CustomTable.jsx";
import { fetchMouByCompany } from "../../../../apiCalls/MousApi.jsx";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { updateMouStatus } from "../../../../apiCalls/MousApi.jsx";

const PendingAndProcessing = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const companyId = userData?.profileKey?._id;

  const { data: mous = [] } = useQuery({
    queryKey: ["mous", companyId],
    queryFn: () => fetchMouByCompany(companyId),
    enabled: !!companyId,
  });

  const filteredMous = mous.filter(
    (mou) => mou.status !== "Accepted" && mou.status !== "Rejected"
  );

  const { mutate: updateStatus } = useMutation({
    mutationFn: updateMouStatus,
    onSuccess: () => {
      queryClient.invalidateQueries(["mous", companyId]);
    },
  });

  const columns = [
    {
      accessorKey: "collegeId.name",
      header: "College",
    },
    {
      accessorKey: "collegeId.contactEmail",
      header: "College Email",
    },
    {
      accessorKey: "collegeId.contactPhone",
      header: "College Phone",
    },
    {
      accessorKey: "status",
      header: "Status",
    },
    {
      accessorKey: "approachDate",
      header: "Approach Date",
      Cell: ({ cell }) => new Date(cell.getValue()).toLocaleDateString(),
    },
    {
      accessorFn: (row) => row,
      header: "Actions",
      Cell: ({ cell }) => {
        let row = cell.getValue();
        return (
          <Button
            variant="outlined"
            // disabled={["Accepted", "Rejected"].includes(row.status)}
            sx={{ fontSize: 12, backgroundColor: "#97d1dfff" }}
            onClick={() => {
              if (row.status === "Pending") {
                updateStatus(
                  { mouId: row._id, status: "Processing" },
                  {
                    onSuccess: () => {
                      navigate("/industry/companyprofile/details", {
                        state: row,
                      });
                    },
                  }
                );
              } else {
                navigate("/industry/companyprofile/details", { state: row });
              }
            }}
          >
            MOU Details
          </Button>
        );
      },
    },
  ];
  return (
    <>
      <CustomTable columns={columns} data={filteredMous} rowHeight={40} />
    </>
  );
};

export default PendingAndProcessing;
