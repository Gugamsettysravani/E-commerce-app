
import react from 'react';
// import React.Component from 'react';
class UserClass extends react.Component{
 constructor(props) {
    super(props);

    this.state={
        count:0,
    }
    
 }
 

render(){
    const {name}=this.props;
    
    return(
    <div>
        <h1> Count:{this.state.count}</h1>
        <button  onClick={()=>{
            this.setState({
                count:this.state.count+1,
            })
        }}> Increase Count</button>
        <h2>{name}</h2>
        <h2>Loaction:Rlykodur</h2>
        <h2>Contact:sravanisree@gmail.com</h2>
    </div>
    ) 
}



}
export default UserClass;








