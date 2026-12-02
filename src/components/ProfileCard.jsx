const ProfileCard = ({ names }) => {
    return (
        <>
            {names.map((obj) => (
                <p key={obj.id}> {`Components : ${obj.name}`}</p>
            ))}
        </>
    )
}
export default ProfileCard;

