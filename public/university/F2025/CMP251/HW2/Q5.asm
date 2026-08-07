TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
    ; Your data goes here

    A DWORD 6 dup(?)
    B DWORD 6 dup(?)
    ans DWORD -1;
    arr DWORD 10 dup(?)
    res BYTE "The first element that is a multiple of 5 and 7 is: ",0
    msg BYTE "Enter the value of array A: ",0
    msg2 BYTE "Enter the value of array B: ", 0

    msg3 BYTE "the array A is: ",0
    msg4 BYTE "The array B is: ",0


.code
main PROC



    lea edx, msg;
    call WriteString;
    call crlf;
    lea esi, A;
    mov ecx, 6;
    getit:

        call ReadInt;
        mov DWORD ptr[esi], eax;
        add esi, TYPE A;
        loop getit;
    lea edi, B;
    mov ecx, 6;
    call crlf;
    lea edx, msg2;
    call WriteString;
    call crlf;

    gett:

        call ReadInt;
        mov DWORD ptr[edi], eax;
        add edi, TYPE B;
        loop gett;
    mov ecx, 6;
    lea esi, A;
    lea edi, B;
    call swap;

    mov ecx, 6;
    lea esi, A;
    call crlf;
    lea edx, msg3;
    call WriteString;
    call crlf;
    printer1:
        mov eax, DWORD ptr[esi];
        call WriteInt;
        add esi, TYPE A;
        call crlf;
        loop printer1

    lea edi, B;
    mov ecx, 6;
    lea edx, msg4;
    call crlf;
    call WriteString;

    call crlf;
    printer2:
        mov eax, DWORD ptr[edi];
        call WriteInt;
        add edi, TYPE B;
        call crlf;
        loop printer2





    exit
main ENDP





swap PROC



push esi;
push edi;
push ecx;

start:

    mov eax, dword ptr[esi];
    mov ebx, dword ptr[edi];
    cmp eax, ebx;
    jle noswap;
    mov [edi], eax;
    mov [esi],ebx;
noswap:
    add esi, TYPE A;
    add edi, TYPE A;


    loop start

pop esi;
pop edi;
pop ecx;

ret;
swap ENDP
















;===============================================================================================

complement PROC

;input: ebx
;output: eax  ( the 2's complement of ebx )
;returns nothing

push ebx;

mov eax, ebx; 
xor eax, 0FFFFFFFFh;

add eax, 1;

pop ebx;
ret;
complement ENDP;



popcount PROC

;input: ebx;
;output: eax (number of on bits)
;returns: nothing 
push ebx;
mov eax, ebx;
mov ecx, 32;
mov edx, 0;
yale:
    ror eax, 1;
    jnc nope;
    inc edx;
    nope:

    loop yale;
mov eax, edx;
pop ebx;
ret;
popcount ENDP



changebytes PROC

;input: ebx;
;output: ebx; 
;return: nothing 

or ebx, 00FFFF00h;

ret;
changebytes ENDP;




;--------------------------------------------------------------------------------------------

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

 ;-----------------------------------------------------












 ;---------------------------------------------------------------------------------------------







findMax proc
; input: esi, ecx;
push esi;
push ecx;

mov eax,0;

finder:
    cmp dword ptr[esi], eax;
    jle skip;
    mov eax, dword ptr[esi];
    

skip:
    add esi, TYPE arr;


    
    loop finder


pop esi;
pop ecx;


ret;
findMax ENDP


findMin proc

push esi;
push ecx;
mov eax, dword ptr[esi];

finder2:
    cmp dword ptr[esi], eax;
    jge skipp;
    mov eax, dword ptr[esi];

skipp:
    add esi, TYPE arr;

    loop finder2

pop esi;
pop ecx;
ret;

findMin ENDP

















Strlen PROC
;input: esi 
;output: eax 
; computes the length of a string 

push esi; save the regs 

mov eax, 0;



countit:
    cmp BYTE ptr[esi], 0; compare with nullptr 
    je done;
    inc eax;
    inc esi;
    jmp countit;

done:
    ; restore everything 
    pop esi;
    ret;
strlen ENDP



    















;--------------------------------------

Factorial proc

; input: ecx
; return: n! 
; n>= 0 


mov eax, 1
; accumlator

cmp ecx, 0;
je done;


looper:
    mul ecx;

    

    loop looper



done:
    ret
Factorial ENDP

















END main












