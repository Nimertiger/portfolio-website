TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
    ; Your data goes here
    string1 BYTE 16 dup(?)
    string2 BYTE "Please enter the input string: ", 0
    string3 BYTE "The modified string is: ", 0

.code
main PROC
    ; Your code goes here
    lea edx, string2;
    call WriteString;
    mov edx,0;

    mov edx, OFFSET string1;
    mov ecx, 16;

    call Crlf;
    call ReadString;
    mov ecx, 15;
    mov esi, 0;
    start:
        add BYTE ptr string1[esi], 32;
        inc esi;
        loop start

    lea edx, string3;
    call WriteString;
    mov edx, 0;
    lea edx, string1;
    call WriteString;





    exit
main ENDP
END main

