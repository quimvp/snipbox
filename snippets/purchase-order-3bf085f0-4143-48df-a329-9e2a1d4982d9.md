# Purchase Order

Lenguaje: ObjectScript (IRIS)  
Etiquetas: Pedidos  
Favorito: no

```objectscript
PO(idmSel)
	; ---------------------------------------------------------------
	; Purchase Order
	; w $$PO^DEICOSFuncions5()
	; ---------------------------------------------------------------
	n i,idmAct,count,lon,prefix,ind,val
	s idmAct=%idm
	s idmSel=$g(idmSel)
	i idmSel'="" s %idm=idmSel
	k TPO
	f i=1:1:10 d
	. s count="00000"_$r(100000)
	. s lon=$l(count)
	. s count=$e(count,lon-2,lon)
	. s prefix=$s(%idm=1:"CO",%idm=2:"PC",1:"PO")
	. s TPO(i)=prefix_$e(Avui,3,6)_count
	s ind=$r(10)+1,val=$g(TPO(ind))
	s %idm=idmAct
	k TPO
	q val
```
