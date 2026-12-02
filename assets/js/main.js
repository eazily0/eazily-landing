import { initializeNavigation } from './site-navigation.js';
import { initializeServiceDiscovery } from './service-discovery.js';
import { initializeWaitlist } from './waitlist-signup.js';

initializeNavigation(document, window);
initializeServiceDiscovery(document, window, window.EazilySearch);
initializeWaitlist(document, window);
