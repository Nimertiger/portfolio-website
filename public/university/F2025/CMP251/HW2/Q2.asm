TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
    ; Your data goes here
    m BYTE "Enter an unsigned decimal number: ",0
    res BYTE "The number of prime numbers is: ",0
    A DWORD 10 dup(?)
    arr DWORD 10 dup(?)

    COUNT DWORD 0

.code
main PROC

    mov ecx, 10;
    lea edx, m;
    lea esi, A;
    getit:
        call WriteString;
        call ReadInt;
        mov DWORD ptr[esi], eax;
        add esi, TYPE A;
    
        loop getit;

    mov eax, 0;
    mov ecx, 10;
    lea esi, A;
    lea edx, res;
 
    call WriteString;
    mov edx, 0;
    call isprime;
    mov eax, COUNT;
    call WriteInt;






    
    exit
main ENDP



 


 isprime PROC
 ;input: esi, ecx;
 ;ouput: number of prime numbers in COUNt VARIABLE
 ;returns nothing

 push esi;
 push ecx;
 mov edx,0;
 
 mov ecx, 10;
 mainloop:
    push ecx;
    mov ecx, dword ptr[esi];
    cmp ecx, 1;
    jle notprime;

    dec ecx;
    checkit:
        
        mov eax, DWORD ptr[esi]
        cmp ecx, 1;
        je prime;

        mov edx, 0;
        div ecx;
        cmp edx, 0;
        je notprime;



        loop checkit;
prime:
    inc COUNT;


notprime:
    
    add esi, TYPE A;

     pop ecx;


    loop mainloop;

 pop esi;
 pop ecx;

 ret
 isprime ENDP

END main






