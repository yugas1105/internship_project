import CustomTable from "../../../../components/CustomTable.jsx";
import { fetchMouByCompany } from "../../../../apiCalls/MousApi.jsx";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const ActiveColleges = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const companyId = userData?.profileKey?._id;

  const { data: mous = [], isLoading } = useQuery({
    queryKey: ["mous", companyId],
    queryFn: () => fetchMouByCompany(companyId),
    enabled: !!companyId,
  });

  //  ONLY ACCEPTED
  const acceptedMous = mous.filter((mou) => mou.status === "Accepted");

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
      accessorKey: "signedAt",
      header: "Signed Date",
      Cell: ({ cell }) =>
        cell.getValue() ? new Date(cell.getValue()).toLocaleDateString() : "-",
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
      data={acceptedMous}
      rowHeight={40}
      loading={isLoading}
    />
  );
};

export default ActiveColleges;
