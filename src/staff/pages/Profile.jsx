import SupplierLayout from "../layouts/SupplierLayout";

function Profile() {

    const supplier =
        JSON.parse(localStorage.getItem("supplier")) || {};

    return (

        <SupplierLayout>

            <h1
                style={{
                    textAlign:"center",
                    color:"#1f2937",
                    marginBottom:"30px"
                }}
            >
                Profile
            </h1>

            <div
                style={{
                    width:"700px",
                    margin:"auto",
                    background:"white",
                    borderRadius:"10px",
                    padding:"30px",
                    boxShadow:"0px 2px 10px rgba(0,0,0,0.15)"
                }}
            >

                <div
                    style={{
                        display:"flex",
                        justifyContent:"center",
                        marginBottom:"25px"
                    }}
                >

                    <div
                        style={{
                            width:"120px",
                            height:"120px",
                            borderRadius:"50%",
                            background:"#2563eb",
                            display:"flex",
                            justifyContent:"center",
                            alignItems:"center",
                            color:"white",
                            fontSize:"45px",
                            fontWeight:"bold"
                        }}
                    >

                        {supplier.name
                            ? supplier.name.charAt(0).toUpperCase()
                            : "S"}

                    </div>

                </div>

                <table
                    style={{
                        width:"100%",
                        borderCollapse:"collapse"
                    }}
                >

                    <tbody>

                        <tr>

                            <td style={labelStyle}>
                                Staff Name
                            </td>

                            <td style={valueStyle}>
                                {supplier.name}
                            </td>

                        </tr>

                        <tr>

                            <td style={labelStyle}>
                                Email
                            </td>

                            <td style={valueStyle}>
                                {supplier.email}
                            </td>

                        </tr>

                        <tr>

                            <td style={labelStyle}>
                                Role
                            </td>

                            <td style={valueStyle}>
                                Staff
                            </td>

                        </tr>

                        <tr>

                            <td style={labelStyle}>
                                Status
                            </td>

                            <td style={valueStyle}>
                                Active
                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>

        </SupplierLayout>

    );

}

const labelStyle={

padding:"18px",
fontWeight:"bold",
width:"220px",
borderBottom:"1px solid #ddd"

};

const valueStyle={

padding:"18px",
borderBottom:"1px solid #ddd"

};

export default Profile;