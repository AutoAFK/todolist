/**
 * @param {Object} options
 * @param {string} options.type
 * @param {string} options.textContent
 * @param {string[]} options.classList
 * @returns {HTMLElement}
 */
export default function Component({type,textContent,classList = []}){
  const component = document.createElement(type);
  component.textContent = textContent;
  component.classList.add(...classList);
  return component;
}