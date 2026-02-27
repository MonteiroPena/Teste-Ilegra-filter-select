import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

/**
 * Componente List
 * Renderiza uma tabela estilizada com os dados dos produtos
 * @param {Object} props
 * @param {Array} props.data - Lista de itens a serem exibidos na tabela
 */
const List = ({ data = [] }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Nome</TableCell>
            <TableCell>Categoria</TableCell>
            <TableCell>Valor</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {/* Mapeia os dados para gerar as linhas da tabela */}
          {data.map((item) => (
            <TableRow key={item.id} hover>
              <TableCell>{item.id}</TableCell>
              <TableCell sx={{ fontWeight: 500 }}>{item.name}</TableCell>
              <TableCell>{item.category}</TableCell>
              <TableCell>R$ {item.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default List;
