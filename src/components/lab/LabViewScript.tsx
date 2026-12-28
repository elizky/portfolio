import { LAB_VIEW_KEY } from '@/lib/lab';

export function LabViewScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var v=localStorage.getItem('${LAB_VIEW_KEY}');if(v==='list'||v==='gallery')document.documentElement.dataset.labView=v;}catch(e){}})();`,
      }}
    />
  );
}
