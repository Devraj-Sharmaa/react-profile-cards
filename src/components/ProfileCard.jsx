const ProfileCard = ({ names }) => {
    let user = names.find(obj => obj.id === 3)
    return (
        <>
            {/* {names.map((obj) => (
                <p key={obj.id}>Components : {obj.name}</p>
            ))} */}

            {/* {names.filter(obj => (obj.age >= 18 && obj.age <= 22))
                .map(obj => <p key={obj.id}>Components : {obj.name.toUpperCase()}</p>)
            } */}

            <p>{user ? `Component : ${user.name} and HIs Age is ${user.age}` : "Not Found"}</p>
        </>
    )
}
export default ProfileCard;

