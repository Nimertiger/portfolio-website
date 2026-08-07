

TITLE Name/Purpose Here

INCLUDE Irvine32.inc

.data
	; Your data goes here
	
	Mesg BYTE "The value of A is: ",0
	i DWORD 1


.code
main PROC
	; Your code goes here
	lea edx, Mesg;
	call WriteString;

	mov eax, 0;
	mov ecx, 9;
	start:
		add eax, i;
		add eax, i;
		add eax, i;
		add eax, i;
		add eax, 9;
		inc i;
		loop start

	call WriteInt;
	




	
	exit
main ENDP
END main



