import {Component} from 'react'
import {Button, Div, Heading} from './styledComponents'

class EditableText extends Component {
  state = {isChanged: false, inputData: ''}

  editOrSave = event => {
    this.setState({inputData: event.target.value})
  }

  btnClick = () => {
    this.setState(prevs => ({isChanged: !prevs.isChanged}))
  }

  render() {
    const {isChanged, inputData} = this.state
    return (
      <Div
        color="red"
        bg_color="#f5d0fe"
        display="flex"
        height="50vh"
        justify="center"
        align="center"
      >
        <Div
          color="red"
          bg_color="white"
          display="block"
          align="center"
          padding="30px"
          margin="100px"
        >
          <Heading>Editable Text Input</Heading>
          <Div>
            {isChanged ? (
              <p>{inputData}</p>
            ) : (
              <input
                type="textbox"
                value={inputData}
                onChange={this.editOrSave}
              />
            )}
            <Button type="button" onClick={this.btnClick}>
              {isChanged ? 'Edit' : 'Save'}
            </Button>
          </Div>
        </Div>
      </Div>
    )
  }
}

export default EditableText
