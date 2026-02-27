import React from "react";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select as MuiSelect,
} from "@mui/material";

/**
 * Componente Select Customizado
 * Abstração do componente Select do Material UI para uso com listas de objetos
 * 
 * @param {Object} props
 * @param {Array} props.options - Lista de opções a serem exibidas no dropdown
 * @param {string} props.valueKey - Nome da propriedade que serve como valor (default: "id")
 * @param {string} props.label - Texto do label do input
 * @param {string} props.labelKey - Nome da propriedade que serve como label (default: "name")
 * @param {any} props.value - Valor atualmente selecionado
 * @param {Function} props.onChange - Função callback disparada ao mudar a seleção
 */
const Select = ({
  options = [],
  valueKey = "id",
  label = "Selecionar",
  labelKey = "name",
  value,
  onChange,
}) => {
  return (
    <FormControl fullWidth variant="outlined">
      <InputLabel>{label}</InputLabel>
      <MuiSelect
        value={value || ""}
        // Garante que o valor retornado seja apenas o ID/Value e não o evento completo
        onChange={(e) => onChange && onChange(e.target.value)}
        label={label}
      >
        {/* Renderiza dinamicamente os itens do menu baseado nas options fornecidas */}
        {options.map((option) => (
          <MenuItem key={option[valueKey]} value={option[valueKey]}>
            {option[labelKey]}
          </MenuItem>
        ))}
      </MuiSelect>
    </FormControl>
  );
};

export default Select;
