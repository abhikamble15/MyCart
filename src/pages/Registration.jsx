import { useState } from "react";

const Registration = () => {
    const [user, setUser] = useState({
        "Name": "",
        "Email": "",
        "Mobile": "",
        "Address": ""
    })
    const [errors, setErrors] = useState({});

    const handlechange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    }
    const validate = () => {
        let newErrors = {};

        if (!user.Name.trim()) {
            newErrors.name = "Name is required";
        }

        // EMAIL
        if (!user.Email) {

            newErrors.email =
                "Email is required";

        } else if (
            !/\S+@\S+\.\S+/.test(user.Email)
        ) {

            newErrors.email =
                "Invalid email format";

        }
        if(!user.Mobile)
        {
            newErrors.mobile = "Mobile number is required"
        }
        else if(! Number(user.Mobile)){
                newErrors.mobile = "Number should be numeric"
        }
        else if(user.Mobile.length<10){
                newErrors.mobile = "Number should be 10 digit."
        }
        setErrors(newErrors);

    }
    const handlesignup = (e) => {
        e.preventDefault();

        if (validate()) {

            console.log(user);

            alert("Registration Successful");

        }

    }

    return (
        <>
            <div className="container">
                <h3>Sign-Up</h3>
                <br />
                <br />
                <div class="form-group">
                    <div className="col-lg-2">
                        Name :
                    </div>
                    <div className="col-lg-4">
                        <input type="text" className="form-control" name="Name" value={user.Name} onChange={handlechange} />
                        {errors.name && (<small className="text-danger">{errors.name}</small>)}
                    </div>
                </div>
                <div class="form-group">
                    <div className="col-lg-2">
                        Email :
                    </div>
                    <div className="col-lg-4">
                        <input type="text" className="form-control" name="Email" value={user.Email} onChange={handlechange} />
                        {errors.email && (<small className="text-danger">{errors.email}</small>)}
                    </div>
                </div>
                <div class="form-group">
                    <div className="col-lg-2">
                        Mobile :
                    </div>
                    <div className="col-lg-4">
                        <input type="text" className="form-control" name="Mobile" value={user.Mobile} onChange={handlechange} />
                        {errors.mobile && (<small className="text-danger">{errors.mobile}</small>)}
                    </div>
                </div>
                <div class="form-group">
                    <div className="col-lg-2">
                        Address :
                    </div>
                    <div className="col-lg-4">
                        <textarea type="text" className="form-control" name="Address" rows={2} value={user.Address} onChange={handlechange} />
                    </div>
                </div>
                <br />
                <div class="form-group">+

                    <button className="btn  btn-success btn-block" onClick={handlesignup}> Sign Up</button>

                </div>
            </div>
        </>
    )

}

export default Registration;
