import DOMPurify from 'dompurify';
import { marked } from 'marked';

export const textToHtml = (text: string) => {

    const rawHtml = marked.parse(text);
    console.log(rawHtml);

    return DOMPurify.sanitize(rawHtml as string);
};