function ProfilePicture(){
 const imageUrl="https://th.bing.com/th/id/R.5753bf07de934e2869f766baa8f8094f?rik=O4W7V0P3BPMhcw&pid=ImgRaw&r=0"
 const handleClick = (e) => {
    e.target.style.display = "none";
  }
 return(
    <img onClick={(e) => handleClick(e)} src={imageUrl} alt="Profile Picture" />
 )
}
export default ProfilePicture;