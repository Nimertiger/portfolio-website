TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
    ; Your data goes here
    grades DWORD 6 dup(?)
    Mesg BYTE "Please enter the six grades: ",0
    Finale BYTE "The total course grade is: ",0
    lengthh = LENGTHOF grades

.code
main PROC
    ; Your code goes here
    lea edx, Mesg;
    call WriteString;
    mov ecx, lengthh;
    mov esi, OFFSET    grades;
    start:
        
        call ReadInt;
        mov DWORD ptr[esi], eax;
        add esi, TYPE grades;

        loop start
    
    mov esi, 0;
    mov eax, 0;
    mov ecx, lengthh;
    call crlf;
    next:
        add eax,DWORD ptr[grades+esi];
    
        loop next;
    lea edx, Finale;
    call WriteString;
    call WriteInt;

    
    exit
main ENDP
END main












