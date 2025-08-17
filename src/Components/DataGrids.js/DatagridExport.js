import { DataGrid } from "@mui/x-data-grid";
import * as React from "react";


export default function MyTable() {
    //   const [rows, setRows] = React.useState([]);

    //   React.useEffect(() => {
    //     const fetchAll = async () => {
    //       const res = await fetch("/api/my-table?all=true");
    //       const data = await res.json();
    //       setRows(data);
    //     };
    //     fetchAll();
    //   }, []);
    const rows = [
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
        { id: 3, name: "Charlie" },
        { id: 4, name: "David" },
        { id: 5, name: "Eve" },
        { id: 6, name: "Frank" },
        { id: 7, name: "Grace" },
        { id: 8, name: "Hannah" },
        { id: 9, name: "Isaac" },
        { id: 10, name: "Jack" },
        { id: 11, name: "Karen" },
        { id: 12, name: "Leo" },
        { id: 13, name: "Mona" },
        { id: 14, name: "Nathan" },
        { id: 15, name: "Olivia" },
        { id: 16, name: "Paul" },
        { id: 17, name: "Quincy" },
        { id: 18, name: "Rachel" },
        { id: 19, name: "Sam" },
        { id: 20, name: "Tina" },
    ];
    const columns = [
        { field: "id", headerName: "ID", width: 100 },
        { field: "name", headerName: "Name", width: 200, flex: 1 },
        {
            field: "actions",
            headerName: "Actions",
            sortable: false,
            filterable: false,
            width: 150,
            renderCell: (params) => <button>Edit</button>,
            disableExport: true,
        },
    ];

    return (
        <DataGrid
            rows={rows}
            columns={columns}
            initialState={{
                pagination: {
                    paginationModel: {
                        pageSize: 5,
                    },
                },
            }}
            showToolbar disableColumnFilter disableColumnMenu
            pageSizeOptions={[5]}
            checkboxSelection
            disableRowSelectionOnClick
        />
    );
}