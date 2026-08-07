TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
    ; Your data goes here
    eve BYTE "The sum of even numbers is: ",0
    odd BYTE "The product of odd numbers is: ", 0
    msg BYTE "Enter a signed decimal number: ",0
    PROD DWORD 1
    SUM DWORd 0
    A DWORD 10 dup(?)
    arr dword 10 dup(?)
    

.code
main PROC

    mov eax, 0;

    ; get input 

    mov ecx, lengthof A;
    lea edx, msg;
    lea esi, A;
    getit:
        call WriteString;

        call ReadInt;
        mov [esi], eax;
        add esi, TYPE A;


        loop getit

    mov edx, 0;
    lea edx, eve;
    call WriteString;
    mov eax, 0;
    lea esi, A;
    mov ecx, 10;
    call sumeven;
    mov eax, SUM;
    call WriteInt;
    mov eax, 1;

    call crlf;
    lea edx, odd;
    lea esi, A;
    mov ecx, lengthof A;
    call WriteString;
    call prododd;
    mov eax, PROD;
    call WriteInt;



    
    exit
main ENDP


sumeven PROC

; inputs: esi, ecx, eax
; outputs: SUM variable
; return sum of even numbers in prod

push esi;
push ecx;
mov eax, 0;

travis:
    mov eax, 0;
    mov eax, DWORD ptr[esi];
    and eax, 1;
    cmp eax, 0;
    jne skip;
    mov eax, DWORD ptr[esi];
    add SUM, eax;
skip:
    add esi, TYPE A;


    loop travis

pop esi;
pop ecx;
ret;

sumeven ENDP


prododd PROC

;input: esi, eax, ecx;
;output: PROD
; return the produc of odd integers 
push esi;
push ecx;
mov eax, 1;

scott:
    mov ebx, DWORD ptr [esi];
    and ebx, 1;
    je noman; even 
    mov ebx, DWORD ptr [esi];
    imul ebx;
noman:
    add esi, TYPE A;


    loop scott
mov PROD, eax;
pop esi;
pop ecx;
ret;
prododd ENDP


END main












