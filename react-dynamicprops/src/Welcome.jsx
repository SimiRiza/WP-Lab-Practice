function Welcome(props){
   return(
     <div style={props.styles.box}>
        <h3>this is dynamic msg</h3>
        <br /><br />
        <h3 style={{display: "block"}}>Hello {props.msg}!</h3>
    </div>
   );
}
export default Welcome;