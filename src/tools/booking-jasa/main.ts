import '../../app.css';
import { mount } from 'svelte';
import BookingApp from './BookingApp.svelte';

const app = mount(BookingApp, {
  target: document.getElementById('app')!
});

export default app;
