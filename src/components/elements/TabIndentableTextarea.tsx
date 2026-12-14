import * as React from 'react';

/**
 * A textarea that allow tabbing for indentation
 */
export default function TabIndentableTextarea(
  props: React.DetailedHTMLProps<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    HTMLTextAreaElement
  >
) {
  const ref = React.useRef<HTMLTextAreaElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (el) {
      // https://stackoverflow.com/questions/6637341/use-tab-to-indent-in-textarea
      const handleKeydown: (
        this: HTMLTextAreaElement,
        ev: KeyboardEvent
      ) => void = function (e) {
        if (e.key == 'Tab') {
          e.preventDefault();
          const start = this.selectionStart;
          const end = this.selectionEnd;

          // set textarea value to: text before caret + tab + text after caret
          this.value =
            this.value.substring(0, start) + '\t' + this.value.substring(end);

          // put caret at right position again
          this.selectionStart = this.selectionEnd = start + 1;
        }
      };
      el.addEventListener('keydown', handleKeydown);
      return () => {
        el.removeEventListener('keydown', handleKeydown);
      };
    }
  }, []);

  return <textarea {...props} ref={ref} />;
}
