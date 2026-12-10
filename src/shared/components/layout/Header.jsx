import { useState } from 'react';
import { NavLink, Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Tooltip,
  useScrollTrigger,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import navigation from '../../constants/navigation';
import Logo from './Logo';

const navLinkSx = {
  color: 'text.secondary',
  fontWeight: 500,
  px: 1.5,
  borderRadius: 999,
  '&:hover': { color: 'text.primary', bgcolor: 'transparent' },
  '&.active': { color: 'text.primary' },
  '&.active::after': {
    content: '""',
    position: 'absolute',
    left: '50%',
    bottom: 2,
    width: 4,
    height: 4,
    borderRadius: '50%',
    bgcolor: 'primary.main',
    transform: 'translateX(-50%)',
  },
};

const Header = ({ mode, onToggleMode }) => {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 });
  const isDark = mode === 'dark';

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        color="transparent"
        sx={(theme) => ({
          bgcolor: alpha(theme.palette.background.default, scrolled ? 0.85 : 1),
          backdropFilter: scrolled ? 'saturate(180%) blur(12px)' : 'none',
          borderBottom: '1px solid',
          borderColor: scrolled ? 'divider' : 'transparent',
          color: 'text.primary',
          transition: 'border-color .2s ease, background-color .2s ease',
        })}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 76 }, gap: 1 }}>
            <Logo />

            <Box component="nav" aria-label="Principal" sx={{ display: { xs: 'none', md: 'flex' }, ml: 'auto', gap: 0.5 }}>
              {navigation.map((item) => (
                <Button key={item.to} component={NavLink} to={item.to} sx={navLinkSx}>
                  {item.label}
                </Button>
              ))}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: { xs: 'auto', md: 2 } }}>
              <Tooltip title={isDark ? 'Modo claro' : 'Modo oscuro'}>
                <IconButton onClick={onToggleMode} aria-label="Cambiar modo de color" sx={{ color: 'text.secondary' }}>
                  {isDark ? <LightModeOutlined fontSize="small" /> : <DarkModeOutlined fontSize="small" />}
                </IconButton>
              </Tooltip>
              <Button
                component={RouterLink}
                to="/contacto"
                variant="contained"
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                Hablemos
              </Button>
              <IconButton
                aria-label="Abrir menú"
                onClick={() => setOpen(true)}
                sx={{ display: { md: 'none' }, color: 'text.primary' }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: 'min(320px, 85vw)', bgcolor: 'background.default', p: 2 } } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Logo onClick={() => setOpen(false)} />
          <IconButton aria-label="Cerrar menú" onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List component="nav" aria-label="Principal" onClick={() => setOpen(false)}>
          {[{ label: 'Inicio', to: '/' }, ...navigation, { label: 'Contacto', to: '/contacto' }].map((item) => (
            <ListItemButton
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.to === '/'}
              sx={{
                borderRadius: 2,
                '&.active': { bgcolor: 'background.accentSoft', color: 'primary.main' },
              }}
            >
              <ListItemText
                primary={item.label}
                slotProps={{ primary: { sx: { fontFamily: (t) => t.typography.fontFamilySerif, fontSize: '1.35rem' } } }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
};

export default Header;
