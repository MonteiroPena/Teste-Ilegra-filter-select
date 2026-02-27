import React, { useEffect, useState, useMemo } from "react";
import { 
  Grid, 
  Container, 
  Typography, 
  Box, 
  Paper, 
  Divider,
  CircularProgress,
  Fade
} from "@mui/material";
import List from "./components/List";
import Select from "./components/Select";
import mockFetch from "./mock";
import "./styless.css";

export default function App() {
  // Estado para armazenar a lista completa de produtos vinda do mock
  const [objList, SetObjList] = useState([]);
  // Estado para controlar a categoria selecionada no filtro
  const [selectedCategory, setSelectedCategory] = useState("");
  // Estado para controlar o carregamento inicial dos dados
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Busca os dados assincronamente ao montar o componente
    mockFetch().then((list) => {
      SetObjList(list);
      setLoading(false); // Finaliza o estado de carregamento
    });
  }, []);

  // useMemo para extrair categorias únicas da lista de produtos sem recalcular desnecessariamente
  const categories = useMemo(() => {
    // Cria um Set para garantir valores únicos de categorias
    const uniqueCategories = [...new Set(objList.map((item) => String(item.category)))];
    // Formata as categorias para o padrão esperado pelo componente Select
    const categoryOptions = uniqueCategories.map((cat) => ({ id: cat, name: `Categoria ${cat}` }));
    // Retorna a opção padrão "Todas" seguida pelas categorias dinâmicas
    return [{ id: "", name: "Todas as Categorias" }, ...categoryOptions];
  }, [objList]);

  // useMemo para filtrar a lista baseada na categoria selecionada
  const filteredList = useMemo(() => {
    // Se nenhuma categoria estiver selecionada, retorna a lista original completa
    if (!selectedCategory) return objList;
    // Caso contrário, retorna apenas os itens que pertencem à categoria selecionada
    return objList.filter((item) => item.category === selectedCategory);
  }, [objList, selectedCategory]);

  return (
    <Box className="dashboard-container">
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
        <Paper elevation={0} className="dashboard-paper" sx={{ p: { xs: 3, md: 5 } }}>
          {/* Cabeçalho do Dashboard */}
          <Box className="dashboard-header">
            <Typography variant="h3" component="h1" className="dashboard-title">
              Ilegra - Frontend de Filtro e Seleção
            </Typography>
            <Typography variant="body1" className="dashboard-subtitle">
              Gerencie e filtre seus produtos por categoria de forma simplificada.
            </Typography>
          </Box>

          <Divider sx={{ mb: 4 }} />

          {/* Exibição condicional: Loading ou Conteúdo */}
          {loading ? (
            <Box className="loading-container">
              <CircularProgress size={60} thickness={4} />
              <Typography variant="body2" color="text.secondary">Carregando produtos...</Typography>
            </Box>
          ) : (
            <Fade in={!loading}>
              <Grid container spacing={4}>
                {/* Coluna Lateral: Filtros */}
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box className="filter-section">
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                      Filtros
                    </Typography>
                    <Box className="filter-card">
                      <Select 
                        options={categories} 
                        value={selectedCategory}
                        onChange={(val) => setSelectedCategory(val)}
                        label="Filtrar por Categoria"
                      />
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          {filteredList.length} produto(s) encontrado(s)
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>

                {/* Coluna Principal: Lista de Itens */}
                <Grid size={{ xs: 12, md: 8 }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                    Lista de Itens
                  </Typography>
                  <Box className="table-container">
                    <List data={filteredList} />
                  </Box>
                  {/* Feedback visual caso o filtro não retorne resultados */}
                  {filteredList.length === 0 && (
                    <Box className="empty-state">
                      <Typography variant="body1">
                        Nenhum produto encontrado para esta categoria.
                      </Typography>
                    </Box>
                  )}
                </Grid>
              </Grid>
            </Fade>
          )}
        </Paper>
        
        {/* Rodapé informativo */}
        <Box className="footer">
          <Typography variant="caption">
            © 2026 Teste Ilegra Filter Select • Desenvolvido com React + MUI
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
