const Navigation = ({ currentPage, setCurrentPage }) => {
  const { isMobile, isTablet, isDesktop } = usePlatformContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(2);

  const navItems = [
    { id: 'home', icon: Home, label: 'Accueil' },
    { id: 'search', icon: Search, label: 'Recherche' },
    { id: 'domains', icon: Globe, label: 'Domaines', badge: 3 },
    { id: 'cart', icon: ShoppingCart, label: 'Panier', badge: 2 },
    { id: 'payments', icon: CreditCard, label: 'Paiements' },
    { id: 'resources', icon: Package, label: 'Ressources' }
  ];