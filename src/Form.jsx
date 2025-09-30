import { Component } from 'react';
import styled from 'styled-components';
import Car from './Car';
import './myCss.css'

const Title = styled.h1 `
  color: red;
  font-size: 80px;

`
const Button = styled.button `
  background-color: black;
  color: white;
  padding: 12px 13px;
  font-size: 15px;

`

// const redTitle = {
//   fontSize: "50px",
//    color: "red"
// }

class Form extends Component {

  state = {
    username: "",
    color: "",
    colors: ["","green", "blue", "violet","yellow", "pink"],
    comment: ""
  }

  handlePseudo = (event) => {
    // event.preventDefault();
    // console.log(event.target.value);
    const value = event.target.value;
    this.setState({
      username: value
    })
  }

  handleColor = (event) => {
    // console.log(event.target.value)
    this.setState({
      color: event.target.value
    })
  }

  handleComments = (event) => {
      console.log(event)
      this.setState({
        comment: event.target.value
      })
  }


  handleSubmitForm = (event) => {
    event.preventDefault()
    console.log(`Username: ${this.state.username} Color: ${this.state.color} Comment: ${this.state.comment}`)
  }

  render () {

    // const myClass = this.props.head ? "blue" : "red";

    return (
      <div>
        <Car color={this.state.color} height="400"/>

        <Title >Commentaire </Title>


       {/* <p className={`${myClass}  bigFont`}>Je suis rouge ou bleu</p>  CAS CSS INLINE*/}
       <p>Je suis rouge ou bleu</p>



        <form action="" onSubmit={this.handleSubmitForm}>
          <div>
            <label>Pseudo</label>
            <input type="text" value={this.state.username}  onChange={this.handlePseudo}/>
          </div>
             <div>
            <label>Couleur</label>
            <select value={this.state.color} onChange={this.handleColor}>
                {/* <option value="green">Vert</option>
                <option value="blue">Bleu</option>
                <option value="violet">Violet</option> */}

                {
                    this.state.colors.map((color, index)=> {
                        return <option key={index} value={color}>{color}</option>
                    })

                }
            </select>
          </div>
          <div>
            <label>Commentaire</label>
            <textarea value={this.state.comment} onChange={this.handleComments}></textarea>
          </div>


          <button>Valider</button>
          <Button>Valider 2</Button>
        </form>
      </div>
    )
  }
}



export default Form;
