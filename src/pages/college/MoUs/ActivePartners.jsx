import CustomTable from "../../../components/CustomTable";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { fetchMouByCollege } from "../../../apiCalls/MousApi.jsx";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const ActivePartners = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const companyId = userData?.profileKey?._id;

  const { data: mous = [] } = useQuery({
    queryKey: ["mous", companyId],
    queryFn: () => fetchMouByCompany(companyId),
    enabled: !!companyId,
  });

  // ONLY ACCEPTED MOUs
  const activePartners = mous.filter(
    (mou) => mou.status === "Accepted"
  );

  const columns = [
    {
      accessorKey: "companyId.name",
      header: "Company",
    },
    {
      accessorKey: "companyId.contactEmail",
      header: "Email",
    },
    {
      accessorKey: "companyId.website",
      header: "Website",
    },
    {
      accessorKey: "signedAt",
      header: "Signed On",
      Cell: ({ cell }) =>
        cell.getValue()
          ? new Date(cell.getValue()).toLocaleDateString()
          : "-",
    },
    {
      accessorFn: (row) => row,
      header: "Actions",
      Cell: ({ cell }) => {
        const row = cell.getValue();
        return (
          <Button
            variant="outlined"
            size="small"
            sx={{ fontSize: 12 }}
            onClick={() =>
              navigate("/college/mousandindustrypartners/details", {
                state: row,
              })
            }
          >
            View Details
          </Button>
        );
      },
    },
  ];

  return (
    <CustomTable
      columns={columns}
      data={activePartners}
      rowHeight={40}
    />
  );
};

export default ActivePartners;
