import { Link } from 'react-router-dom';
import styled from 'styled-components';
import variaveis from '../../styles/variaveis';

export const Circulo = styled(Link)`
  display: flex;
  height: 64px;
  width: 64px;
  border-radius: 100%;
  background-color: ${variaveis.verde};
  color: #fff;
  position: fixed;
  bottom: 40px;
  right: 40px;
  justify-content: center;
  align-items: center;
  font-size: 40px;
  text-decoration: none;
  cursor: pointer;
`;
