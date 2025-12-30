import CustomTable from "../../../../components/CustomTable.jsx";
import { fetchMouByCompany } from "../../../../apiCalls/MousApi.jsx";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";

const RejectedColleges = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const companyId = userData?.profileKey?._id;

  const { data: mous = [], isLoading } = useQuery({
    queryKey: ["mous", companyId],
    queryFn: () => fetchMouByCompany(companyId),
    enabled: !!companyId,
  });

  //  ONLY REJECTED
  const rejectedMous = mous.filter((mou) => mou.status === "Rejected");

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
      accessorKey: "approachDate",
      header: "Rejected On",
      Cell: ({ cell }) => new Date(cell.getValue()).toLocaleDateString(),
    },
    {
      accessorFn: (row) => row,
      header: "Actions",
      Cell: ({ cell }) => {
        const row = cell.getValue();

        return (
          <Button
            variant="outlined"
            sx={{ fontSize: 12, backgroundColor: "#97d1dfff" }}
            onClick={() =>
              navigate("/industry/companyprofile/details", {
                state: row, // pass full mou data
              })
            }
          >
            MOU Details
          </Button>
        );
      },
    },
  ];

  return (
    <CustomTable
      columns={columns}
      data={rejectedMous}
      rowHeight={40}
      loading={isLoading}
    />
  );
};

export default RejectedColleges;
