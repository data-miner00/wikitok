import { mount } from 'svelte';

import { locale } from '$lib/i18n/translations.svelte';

import App from './App.svelte';
import './app.css';

document.documentElement.lang = locale.current;

const app = mount(App, {
  target: document.getElementById('app')!,
});

export default app;
