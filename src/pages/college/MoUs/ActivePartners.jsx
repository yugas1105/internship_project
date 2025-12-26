import CustomTable from "../../../components/CustomTable";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { fetchMouByCollege } from "../../../apiCalls/MousApi.jsx";

const ActivePartners = () => {
  const { userData } = useSelector((state) => state.user);
  const collegeId = userData?.profileKey?._id;

  const { data: mous = [] } = useQuery({
    queryKey: ["active-mous", collegeId],
    queryFn: () => fetchMouByCollege(collegeId),
    enabled: !!collegeId,
  });

  const activePartners = mous.filter((mou) => mou.status === "Accepted");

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
        cell.getValue() ? new Date(cell.getValue()).toLocaleDateString() : "-",
    },
  ];

  return <CustomTable columns={columns} data={activePartners} rowHeight={40} />;
};

export default ActivePartners;
