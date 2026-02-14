import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import BaseButton from '@/components/base/BaseButton.vue';

describe('BaseButton', () => {
  it('renders slot content correctly', () => {
    const wrapper = mount(BaseButton, {
      slots: {
        default: 'Click Me'
      }
    });
    expect(wrapper.text()).toBe('Click Me');
  });

  it('applies the correct variant class', () => {
    const wrapper = mount(BaseButton, {
      props: {
        variant: 'accent'
      }
    });
    expect(wrapper.classes()).toContain('bg-vote-green');
  });

  it('renders as an anchor tag when href is provided', () => {
    const wrapper = mount(BaseButton, {
      props: {
        href: 'https://example.com'
      }
    });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('https://example.com');
  });
});
