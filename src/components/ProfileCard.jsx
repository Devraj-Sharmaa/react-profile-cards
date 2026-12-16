import { TiSocialLinkedin, TiSocialFacebookCircular, TiSocialInstagram } from "react-icons/ti";
import { useState } from "react";

const ProfileCard = ({ user }) => {
    // let user = user.find(obj => obj.id === 1)
    // const handleOnClick = ((name) => {
    //     console.log(name);
    //     console.log('Profile Viewed Successfully!');
    // })
    const [buttonClicked, setButtonClicked] = useState(false)
    const handleOnClick = () => {
        setButtonClicked(true);
    }
    return (
        <>
            {/* {user.map((obj) => (
                <div key={obj.id}>
                    <p>Components : {obj.name}</p>
                    <button onClick={() => { handleOnClick(obj.name) }}>View Profile</button>
                </div>
            ))} */}

            {/* {user.filter(obj => (obj.age >= 18 && obj.age <= 22))
                .map(obj => <p key={obj.id}>Components : {obj.name.toUpperCase()}</p>)
            } */}

            {/* <p>{user ? `Component : ${user.name} and HIs Age is ${user.age}` : "Not Found"}</p> */}

            <div className="classList">
                <img src={user.imgsrc} alt={user.name} />
                <p>Team Member : {user.name} </p>
                <p>Designation : {user.designation} </p>
                <p>
                    <a href=""><TiSocialFacebookCircular /></a>
                    <a href=""><TiSocialLinkedin /></a>
                    <a href=""><TiSocialInstagram /></a>
                </p>
                {buttonClicked === true ? <button>Profile Viewed</button>
                    : <button onClick={handleOnClick}>View Profile</button>}
            </div>

        </>
    )
}
export default ProfileCard;

