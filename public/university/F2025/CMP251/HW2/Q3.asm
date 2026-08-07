TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
    ; Your data goes here
    msg BYTE "Enter a decimal number: ",0
    A DWORD 10 dup(?)
    ans DWORD -1;
    arr DWORD 10 dup(?)
    res BYTE "The first element that is a multiple of 5 and 7 is: ",0
.code
main PROC

    lea edx, msg;
    
    lea esi, A;
    mov ecx, 10;
    getit:
        call WriteString;
        call Readint;
        mov DWORD ptr[esi], eax;
        add esi, TYPE A;


        loop getit
    
    lea esi, A;
    mov ecx, 10;

    call findfs;
    lea edx, res;
    call WriteString;
    mov eax, ans;
    call WriteInt;





    exit
main ENDP


findfs PROC
;input: esi, ecx
;output: eax
;the program outputs the first multiple of 5 and 7 or multiple of 5*7/gcd(5,7) = 35

push esi;
push ecx;
mov ebx, 35;
chris:

    ;get current
    mov edx,0;
    mov eax, DWORD ptr[esi];
    cdq;
    idiv ebx;

    cmp edx, 0;
    je found;


    add esi, TYPE A;
    cmp ecx, 1;
    je outsideboys;

    loop chris;


found:
    mov eax, DWORD ptr[esi];
    mov ans, eax;


outsideboys:
    pop ecx;
    pop esi;


ret
findfs ENDP 





    


END main












