TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
    ; Your data goes here

    A DWORD 10 dup(?)
    ans DWORD -1;
    arr DWORD 10 dup(?)
    res BYTE "The first element that is a multiple of 5 and 7 is: ",0
    msg BYTE "Enter the value of EBX a signed decimal number: ",0
    msg2 BYTE "The 2s complement of EBX is: ", 0
    msg3 BYTE "The number of EBX bits that have a value of equal to 1 is : ",0
    msg4 BYTE "The value of EBX after setting the second and thrid bytes is : ",0

.code
main PROC

    lea edx, msg;
    call WriteString;
    call ReadInt;
    mov ebx, eax;
    
    
    lea edx, msg2;
    call WriteString;
    call complement;
    call Writehex;

    call crlf;
    mov eax, 0;

    lea edx, msg3;
    call WriteString;
    call popcount;
    call WriteInt;

    mov eax, 0;
    call crlf;

    lea edx, msg4;
    call WriteString;
    call changebytes;
    mov eax, ebx;
    call Writehex;


    exit
main ENDP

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


END main












