import '../../app.css';
import { mount } from 'svelte';
import RekapApp from './RekapApp.svelte';

const app = mount(RekapApp, {
  target: document.getElementById('app')!
});

export default app;
