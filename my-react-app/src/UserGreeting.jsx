import PropTypes from "prop-types";
function UserGreeting(props) {
    if(props.isLoggedIn) {
        return <h1 className="greeting">Welcome back, {props.username}!</h1>;
    }
    else{
        return <h1 className="greeting">Please sign up.</h1>;
    }
    //const welcomeMessage = (
    //2 className="welcome-message">
      //Welcome {props.username}
   ///h2>
//

//nst loginPrompt = (
   //h2 className="login-prompt">
       //lease log in to continue
   ///h2>
//

//return (props.isLoggedIn ? welcomeMessage : loginPrompt);

}
UserGreeting.propTypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string
};
UserGreeting.defaultProps = {
    isLoggedIn: false,
    username: "Guest"
};
export default UserGreeting  