'use strict';
window.copyCanonicalSource=async function(source,onFallback){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(source);return {ok:true};}throw new Error('clipboard');}catch(e){onFallback();return {ok:false};}};
