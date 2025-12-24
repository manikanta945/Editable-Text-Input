import styled from 'styled-components'

export const Button = styled.button`
  background-color: #d946ef;
  color:white;
  border:0px transprent;
`
export const Div = styled.div`
  background-color:${props => props.bg_color} ;
  color:${props => props.color}
  height : ${props => props.height};
  display:${props => props.display};
  flex-direction:row;
  padding:${props => props.padding};
  margin:${props => props.margin};
  align-items: ${props => props.align};
  justify-content: ${props => props.justify};
`

export const Heading = styled.h1`
  font-family: Roboto;
  color:black;
`
